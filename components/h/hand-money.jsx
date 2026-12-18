import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ypsahyb5d.css';
import '../../css/q/qrtnmob3l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ypsahyb5d"/><path class="qrtnmob3l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:hand-money"} {...others} />);
}

export default Component;
