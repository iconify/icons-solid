import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/d/de2qrel7t.css';
import '../../css/q/qlfsn2bsj.css';
import '../../css/h/howw7w3bc.css';
import '../../css/f/f730amb9b.css';
import '../../css/d/d39wswb5b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="de2qrel7t"/><rect class="qlfsn2bsj"/><rect class="howw7w3bc"/><rect class="f730amb9b"/><circle class="d39wswb5b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:user-qr"} {...others} />);
}

export default Component;
