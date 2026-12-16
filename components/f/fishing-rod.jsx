import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/p0rzoqbop.css';
import '../../css/s/sfa18c3wp.css';
import '../../css/f/fbaqombtw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="p0rzoqbop wm-shadow"/><path class="sfa18c3wp wm-shadow"/><path class="fbaqombtw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:fishing-rod"} {...others} />);
}

export default Component;
