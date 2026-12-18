import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/emrr_8bmj.css';
import '../../css/q/q1cx0fbip.css';
import '../../css/t/thma_tblk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="emrr_8bmj"/><path class="q1cx0fbip"/><path class="thma_tblk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:ai-01"} {...others} />);
}

export default Component;
