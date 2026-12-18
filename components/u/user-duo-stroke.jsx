import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q2y56ccql.css';
import '../../css/s/sdr5a9bse.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q2y56ccql"/><path class="sdr5a9bse"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:user-duo-stroke"} {...others} />);
}

export default Component;
