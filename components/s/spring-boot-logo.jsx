import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o_fbt8ytn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o_fbt8ytn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:spring-boot-logo"} {...others} />);
}

export default Component;
