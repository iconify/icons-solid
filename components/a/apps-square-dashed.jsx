import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w2g3tmsmu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w2g3tmsmu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:apps-square-dashed"} {...others} />);
}

export default Component;
