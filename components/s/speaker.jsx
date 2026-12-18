import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e39is8bnc.css';

const viewBox = {"width":24,"height":24};
const content = `<path transform="translate(6)" class="e39is8bnc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:speaker"} {...others} />);
}

export default Component;
