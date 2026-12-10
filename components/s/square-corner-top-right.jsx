import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kzl4oqbra.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kzl4oqbra"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:square-corner-top-right"} {...others} />);
}

export default Component;
