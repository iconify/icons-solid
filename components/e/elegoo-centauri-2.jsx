import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cbx7racib.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cbx7racib"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:elegoo-centauri-2"} {...others} />);
}

export default Component;
