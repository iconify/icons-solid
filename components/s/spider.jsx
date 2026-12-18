import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a24yqwbfv.css';
import '../../css/z/zls1_oujj.css';
import '../../css/o/oa73fkz3d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="a24yqwbfv"/><circle class="zls1_oujj"/><line x1="12" x2="12" y1="2.75" y2="6.5"/><path class="oa73fkz3d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:spider"} {...others} />);
}

export default Component;
