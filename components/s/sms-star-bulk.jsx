import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w64jq39kq.css';
import '../../css/g/gjbj12hrt.css';
import '../../css/l/lyw5ijy4a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="w64jq39kq"/><path class="gjbj12hrt"/><path class="lyw5ijy4a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-star-bulk"} {...others} />);
}

export default Component;
