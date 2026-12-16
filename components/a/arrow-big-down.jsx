import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/efcnumi1a.css';
import '../../css/d/di8dho-tb.css';
import '../../css/u/u2zslm1-b.css';
import '../../css/p/pkthwpmgp.css';
import '../../css/i/iaxyhib4w.css';
import '../../css/q/q40nczbql.css';
import '../../css/f/fr0svfbvx.css';
import '../../css/c/chp8fubrr.css';
import '../../css/c/c7cs8vbuv.css';
import '../../css/h/hw4b-yawy.css';
import '../../css/g/gsaverxuz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="efcnumi1a wm-shadow"/><path class="di8dho-tb"/><path class="u2zslm1-b"/><path class="pkthwpmgp"/><path class="iaxyhib4w"/><path class="q40nczbql"/><path class="fr0svfbvx"/><path class="chp8fubrr"/><path class="c7cs8vbuv"/><path class="hw4b-yawy wm-shine"/><path class="gsaverxuz wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-luxe:arrow-big-down"} {...others} />);
}

export default Component;
