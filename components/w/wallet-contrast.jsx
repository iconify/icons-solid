import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lusm7j3qs.css';
import '../../css/r/rnk73bcbo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lusm7j3qs"/><path class="rnk73bcbo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:wallet-contrast"} {...others} />);
}

export default Component;
