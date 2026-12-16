import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g8mmp5bpa.css';
import '../../css/x/xs1erk_ce.css';
import '../../css/y/yctb8zb8r.css';
import '../../css/g/gig82ubot.css';
import '../../css/g/g73nhnbiv.css';
import '../../css/y/y4f9hgmua.css';
import '../../css/a/a7xw3bcee.css';
import '../../css/o/owzhv2crm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="g8mmp5bpa wm-shadow"/><path class="wm-k xs1erk_ce"/><path class="wm-k yctb8zb8r"/><path class="gig82ubot wm-k"/><path class="g73nhnbiv wm-k"/><path class="wm-shine y4f9hgmua"/><path class="a7xw3bcee wm-k"/><path class="owzhv2crm wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:rugby"} {...others} />);
}

export default Component;
