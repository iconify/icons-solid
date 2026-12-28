import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bqihgp3tm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bqihgp3tm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:laptop-minimal-off"} {...others} />);
}

export default Component;
