import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kl3j5fbcb.css';
import '../../css/n/nf33xwhmd.css';
import '../../css/i/iohfsny-u.css';
import '../../css/j/jm5diqjmt.css';
import '../../css/l/lhso2xb9l.css';
import '../../css/k/kpqjsfbux.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kl3j5fbcb wm-shadow"/><path class="nf33xwhmd wm-k"/><path class="iohfsny-u wm-k"/><path class="jm5diqjmt wm-k"/><path class="lhso2xb9l wm-s"/><path class="kpqjsfbux wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:roller-coaster"} {...others} />);
}

export default Component;
