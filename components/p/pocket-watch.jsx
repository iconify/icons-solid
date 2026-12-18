import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ijenebmpr.css';
import '../../css/y/yjsbd8b2n.css';
import '../../css/t/t88z8mbby.css';
import '../../css/z/zlfye460d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ijenebmpr"/><path class="yjsbd8b2n"/><line x1="12" x2="12" y1="6.25" y2="7.5"/><circle class="t88z8mbby"/><path class="zlfye460d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pocket-watch"} {...others} />);
}

export default Component;
