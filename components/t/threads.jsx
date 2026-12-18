import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/li_kcubsq.css';
import '../../css/j/joho3bdiv.css';
import '../../css/p/pwc846ben.css';
import '../../css/f/frj8n_8kd.css';
import '../../css/f/frxp-e1qd.css';
import '../../css/b/bajixkbxa.css';
import '../../css/j/js3ycpb_t.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="li_kcubsq"/><path class="joho3bdiv"/><path class="pwc846ben"/><path class="frj8n_8kd"/><path class="frxp-e1qd"/><path class="bajixkbxa"/><path class="js3ycpb_t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:threads"} {...others} />);
}

export default Component;
