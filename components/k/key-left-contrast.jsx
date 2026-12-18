import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s26eh4bgy.css';
import '../../css/v/vaapkwpxp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s26eh4bgy"/><path class="vaapkwpxp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:key-left-contrast"} {...others} />);
}

export default Component;
