import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i2w7ppb3l.css';
import '../../css/l/lj16i_bet.css';
import '../../css/a/ac0ufjbpo.css';
import '../../css/k/kvd6n8bdq.css';
import '../../css/r/rozjs0fng.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i2w7ppb3l wm-k"/><path class="lj16i_bet wm-k"/><path class="ac0ufjbpo wm-k"/><path class="kvd6n8bdq wm-shine"/><path class="rozjs0fng wm-deco"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:plumbob"} {...others} />);
}

export default Component;
