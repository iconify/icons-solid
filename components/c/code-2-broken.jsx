import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a2gnoub0c.css';
import '../../css/z/zv7zpcb5p.css';
import '../../css/s/swhxccbhb.css';
import '../../css/y/ymjshcbgx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a2gnoub0c"/><path class="zv7zpcb5p"/><path class="swhxccbhb"/><path class="ymjshcbgx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:code-2-broken"} {...others} />);
}

export default Component;
