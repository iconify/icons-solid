import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jmotrtbpy.css';
import '../../css/p/pwt1qs_yp.css';
import '../../css/u/ui4cx2irn.css';
import '../../css/q/q-z88tbyq.css';
import '../../css/d/dpkovbbvb.css';
import '../../css/m/my5flcmty.css';
import '../../css/d/d8i8cdcar.css';
import '../../css/g/gtsjp8b2r.css';
import '../../css/d/dyr9-bjvy.css';
import '../../css/o/oyfu-4bpf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jmotrtbpy wm-shadow"/><path class="pwt1qs_yp wm-k"/><path class="ui4cx2irn wm-k"/><path class="q-z88tbyq wm-k"/><path class="dpkovbbvb wm-k"/><path class="my5flcmty wm-k"/><path class="d8i8cdcar wm-shine"/><path class="gtsjp8b2r wm-a"/><path class="dyr9-bjvy wm-a"/><path class="oyfu-4bpf wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:calendar-cog"} {...others} />);
}

export default Component;
