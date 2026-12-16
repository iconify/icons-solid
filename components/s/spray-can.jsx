import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k16tceb9z.css';
import '../../css/c/cllditelq.css';
import '../../css/k/k9mrlmbem.css';
import '../../css/c/cqj470b1e.css';
import '../../css/j/jtcvlrbnl.css';
import '../../css/a/ainlfcdnq.css';
import '../../css/q/qrmqtkb9i.css';
import '../../css/p/pn7s8-blc.css';
import '../../css/u/u8u3ti9jl.css';
import '../../css/i/iwdi4jbzf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k16tceb9z wm-shadow"/><path class="cllditelq wm-k"/><path class="k9mrlmbem wm-k"/><path class="cqj470b1e wm-k"/><path class="jtcvlrbnl wm-k"/><path class="ainlfcdnq wm-k"/><path class="qrmqtkb9i wm-shine"/><path class="pn7s8-blc wm-a"/><path class="u8u3ti9jl wm-a"/><path class="iwdi4jbzf wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:spray-can"} {...others} />);
}

export default Component;
