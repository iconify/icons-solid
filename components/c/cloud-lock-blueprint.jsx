import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/v/vj34vbbiv.css';
import '../../css/z/znumuzb6o.css';
import '../../css/f/f4kg5jqsm.css';
import '../../css/s/su44dqbwv.css';
import '../../css/g/gnddulbum.css';
import '../../css/e/e481hhzvs.css';
import '../../css/k/ko86ujb-p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="vj34vbbiv wm-deco"/><path class="wm-deco znumuzb6o"/><path class="f4kg5jqsm wm-deco"/><path class="su44dqbwv wm-k"/><path class="gnddulbum wm-a"/><path class="e481hhzvs wm-s"/><path class="ko86ujb-p wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cloud-lock-blueprint"} {...others} />);
}

export default Component;
