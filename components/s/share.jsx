import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xjwwpwbdu.css';
import '../../css/f/fwxaodbab.css';
import '../../css/a/a6ww7hu6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xjwwpwbdu"/><path class="fwxaodbab"/><path class="a6ww7hu6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:share"} {...others} />);
}

export default Component;
