import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/caeoxxbdz.css';
import '../../css/q/qoredfbth.css';
import '../../css/g/g4_urseqs.css';
import '../../css/d/d63hvxpvz.css';
import '../../css/t/ts34ztm5g.css';
import '../../css/t/tgecrbkor.css';
import '../../css/r/rn9xlqbgu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="caeoxxbdz wm-shadow"/><path class="qoredfbth wm-k"/><path class="g4_urseqs wm-k"/><path class="d63hvxpvz wm-k"/><path class="ts34ztm5g wm-k"/><path class="tgecrbkor wm-k"/><path class="rn9xlqbgu wm-shine"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:move-diagonal"} {...others} />);
}

export default Component;
