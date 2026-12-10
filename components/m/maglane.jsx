import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zdc6ffbrw.css';
import '../../css/t/tb6ookb5e.css';

const viewBox = {"width":512,"height":512};
const content = `<rect class="zdc6ffbrw"/><path class="tb6ookb5e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:maglane"} {...others} />);
}

export default Component;
