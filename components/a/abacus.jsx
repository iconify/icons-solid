import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/x0_cgw2yk.css';
import '../../css/u/u9-_uqbtm.css';
import '../../css/b/b3r6iqbum.css';
import '../../css/e/ec518jbbc.css';
import '../../css/i/if7ogzkuf.css';
import '../../css/n/nq-qdubdv.css';
import '../../css/l/l4ndud2jv.css';
import '../../css/a/atnacdbxy.css';
import '../../css/c/c06eugxya.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-shadow x0_cgw2yk"/><path class="u9-_uqbtm wm-k"/><path class="b3r6iqbum wm-k"/><path class="ec518jbbc wm-k"/><path class="if7ogzkuf wm-k"/><path class="nq-qdubdv wm-k"/><path class="l4ndud2jv wm-k"/><path class="atnacdbxy wm-k"/><path class="c06eugxya wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-gothic:abacus"} {...others} />);
}

export default Component;
