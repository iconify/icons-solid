import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/x7outq79h.css';
import '../../css/c/c6cv8hb4e.css';
import '../../css/n/n42myvbxc.css';
import '../../css/n/nmxxrgb0o.css';
import '../../css/c/ckic7bc0a.css';
import '../../css/c/ckha4vb6g.css';
import '../../css/s/s95lbnf6z.css';
import '../../css/z/zoziyrypx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="x7outq79h"/><path class="c6cv8hb4e"/><path class="n42myvbxc"/><path class="nmxxrgb0o"/><path class="ckic7bc0a"/><path class="ckha4vb6g"/><path class="s95lbnf6z"/><path class="zoziyrypx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:replace-all"} {...others} />);
}

export default Component;
