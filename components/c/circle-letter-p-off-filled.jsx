import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q-vzrc49l.css';
import '../../css/k/kl_pzibwv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q-vzrc49l"/><path clip-rule="evenodd" class="kl_pzibwv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:circle-letter-p-off-filled"} {...others} />);
}

export default Component;
