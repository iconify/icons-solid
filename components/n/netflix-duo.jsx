import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/drvry6qhg.css';
import '../../css/k/ky4gs08fh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="drvry6qhg secondary"/><path class="ky4gs08fh primary"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:netflix-duo"} {...others} />);
}

export default Component;
