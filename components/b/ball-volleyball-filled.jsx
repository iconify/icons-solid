import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rl8oa_dwq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rl8oa_dwq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:ball-volleyball-filled"} {...others} />);
}

export default Component;
