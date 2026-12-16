import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/odpr-w86t.css';
import '../../css/s/sy1c0ibam.css';
import '../../css/x/x2te9eb1h.css';
import '../../css/z/zm5cdz44o.css';
import '../../css/l/lf69i0b0c.css';
import '../../css/f/finqn_lsk.css';
import '../../css/d/dwf2tnuar.css';
import '../../css/w/wx6f5gr6p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="odpr-w86t"/><path class="sy1c0ibam"/><path class="wm-shine x2te9eb1h"/><path class="wm-k zm5cdz44o"/><path class="lf69i0b0c wm-a"/><path class="finqn_lsk"/><path class="dwf2tnuar"/><path class="wm-shine wx6f5gr6p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:lamp-floor"} {...others} />);
}

export default Component;
