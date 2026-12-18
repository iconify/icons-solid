import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fqzv37bpt.css';
import '../../css/u/uyjnhbb5a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fqzv37bpt"/><path class="uyjnhbb5a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:ufo-contrast"} {...others} />);
}

export default Component;
