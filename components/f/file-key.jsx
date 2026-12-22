import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/sr0pd5b8q.css';
import '../../css/a/acrzvrb-n.css';
import '../../css/y/yiqds1-dx.css';
import '../../css/r/rzytp8bqy.css';
import '../../css/g/gmsawvb2k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="sr0pd5b8q"/><path class="acrzvrb-n"/><path class="yiqds1-dx"/><path class="rzytp8bqy"/><path class="gmsawvb2k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-key"} {...others} />);
}

export default Component;
