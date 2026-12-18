import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ilbfrvekt.css';
import '../../css/u/u3ujv5bux.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ilbfrvekt"/><path class="u3ujv5bux"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:apple-logo-solid"} {...others} />);
}

export default Component;
