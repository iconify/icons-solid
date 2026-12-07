import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bvx3-65zk.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="bvx3-65zk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"reicon:messenger"} {...others} />);
}

export default Component;
