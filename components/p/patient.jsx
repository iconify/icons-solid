import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rr9ab-bgm.css';
import '../../css/z/zasktgb7y.css';
import '../../css/w/wg-7o7b4r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rr9ab-bgm"/><circle class="zasktgb7y"/><path class="wg-7o7b4r"/><line x1="16" x2="16" y1="4.75" y2="9.75"/><line x1="13.5" x2="18.5" y1="7.25" y2="7.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:patient"} {...others} />);
}

export default Component;
