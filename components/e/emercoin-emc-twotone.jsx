import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/j/jke3u-n2u.css';
import '../../css/o/oaaz2wk9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="ey-iqibqg"/><g class="q6jngzbaq"><path class="jke3u-n2u"/><path class="oaaz2wk9g"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:emercoin-emc-twotone"} {...others} />);
}

export default Component;
