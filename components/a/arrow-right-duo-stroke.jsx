import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o1ti6sbhd.css';
import '../../css/b/bk82xdbyi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o1ti6sbhd"/><path class="bk82xdbyi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:arrow-right-duo-stroke"} {...others} />);
}

export default Component;
