import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s2ybe1bkm.css';
import '../../css/m/m2924xbof.css';
import '../../css/q/q5szpmoph.css';
import '../../css/f/f_1vbkbya.css';
import '../../css/c/cp7hzibfn.css';
import '../../css/w/wxufzu23g.css';
import '../../css/q/qggkugb7m.css';
import '../../css/v/vfj1gt4re.css';
import '../../css/o/ocj00sbqn.css';
import '../../css/a/au41emr4r.css';
import '../../css/y/yo7shpl9g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s2ybe1bkm wm-shadow"/><path class="m2924xbof wm-k"/><path class="q5szpmoph wm-k"/><path class="f_1vbkbya wm-k"/><path class="cp7hzibfn wm-k"/><path class="wm-k wxufzu23g"/><path class="qggkugb7m wm-shine"/><path class="vfj1gt4re wm-a"/><path class="ocj00sbqn wm-k"/><path class="au41emr4r wm-k"/><path class="wm-k yo7shpl9g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:egg-fried"} {...others} />);
}

export default Component;
