import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ayz_px69o.css';
import '../../css/a/ajjk9tq7d.css';
import '../../css/w/w64jq39kq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ayz_px69o"/><path class="ajjk9tq7d"/><path class="w64jq39kq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-star"} {...others} />);
}

export default Component;
