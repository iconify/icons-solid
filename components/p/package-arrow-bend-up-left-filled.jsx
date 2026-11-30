import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e2270_bwc.css';
import '../../css/e/ensoy8-wd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="e2270_bwc"/><path clip-rule="evenodd" class="ensoy8-wd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:package-arrow-bend-up-left-filled"} {...others} />);
}

export default Component;
