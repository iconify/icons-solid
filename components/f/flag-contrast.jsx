import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ie1fwcbtn.css';
import '../../css/a/ab-lpcrdx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ie1fwcbtn"/><path class="ab-lpcrdx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:flag-contrast"} {...others} />);
}

export default Component;
