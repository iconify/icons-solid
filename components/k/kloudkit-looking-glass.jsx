import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f42yyob3l.css';
import '../../css/r/r-65bobnl.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="f42yyob3l"/><path class="r-65bobnl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:kloudkit-looking-glass"} {...others} />);
}

export default Component;
