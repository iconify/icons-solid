import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xdzmxvjjj.css';
import '../../css/l/leznt58ki.css';
import '../../css/p/p57trvqml.css';
import '../../css/n/n42vicbur.css';
import '../../css/c/cz29tjb8w.css';
import '../../css/e/eycsuachn.css';
import '../../css/g/gyej0kbjb.css';
import '../../css/c/ckfibac9g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow xdzmxvjjj"/><path class="leznt58ki wm-k"/><path class="p57trvqml wm-k"/><path class="n42vicbur wm-k"/><path class="cz29tjb8w wm-k"/><path class="eycsuachn wm-k"/><path class="gyej0kbjb wm-shine"/><path class="ckfibac9g wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:worm"} {...others} />);
}

export default Component;
