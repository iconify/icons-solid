import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kxr3l6btr.css';
import '../../css/q/qxnx1pbuj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kxr3l6btr"/><path class="qxnx1pbuj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:moon-contrast"} {...others} />);
}

export default Component;
