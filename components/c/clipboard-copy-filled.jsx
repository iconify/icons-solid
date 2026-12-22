import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/agza9qevi.css';
import '../../css/v/v43gysxys.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="agza9qevi"/><path class="v43gysxys"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:clipboard-copy-filled"} {...others} />);
}

export default Component;
