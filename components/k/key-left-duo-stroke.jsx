import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bu075fbfs.css';
import '../../css/d/d_n2cs_bf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bu075fbfs"/><path class="d_n2cs_bf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:key-left-duo-stroke"} {...others} />);
}

export default Component;
