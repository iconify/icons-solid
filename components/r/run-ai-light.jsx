import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/odgsxfedr.css';
import '../../css/z/zfdvc3afk.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="odgsxfedr"/><path class="zfdvc3afk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:run-ai-light"} {...others} />);
}

export default Component;
