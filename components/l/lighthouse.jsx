import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/ly5mkzlez.css';
import '../../css/f/flvmp7e1c.css';
import '../../css/s/suq1lkntb.css';
import '../../css/f/fqnni2g5h.css';
import '../../css/x/x8347ii_u.css';
import '../../css/u/ua8rl8m7s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ly5mkzlez wm-k"/><path class="flvmp7e1c wm-k"/><path class="suq1lkntb wm-k"/><path class="fqnni2g5h wm-k"/><path class="wm-k x8347ii_u"/><path class="ua8rl8m7s wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:lighthouse"} {...others} />);
}

export default Component;
