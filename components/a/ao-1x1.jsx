import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv9qcacyl.css';
import '../../css/b/b8y8gs_8j.css';
import '../../css/a/a42d9893l.css';
import '../../css/h/hhki-xbps.css';
import '../../css/o/o317t7b7d.css';
import '../../css/h/h7pqmh51c.css';
import '../../css/y/yw6uvabkt.css';
import '../../css/u/u29j3bb-y.css';
import '../../css/h/h2jcx-d3n.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="nv9qcacyl"><path class="b8y8gs_8j"/><path class="a42d9893l"/></g><path class="hhki-xbps"/><path class="o317t7b7d"/><path class="h7pqmh51c"/><path class="yw6uvabkt"/><path class="u29j3bb-y"/><path class="h2jcx-d3n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ao-1x1"} {...others} />);
}

export default Component;
