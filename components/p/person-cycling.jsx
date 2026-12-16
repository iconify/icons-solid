import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/mgtp8qbxk.css';
import '../../css/r/r4excibro.css';
import '../../css/q/qabgn-bjt.css';
import '../../css/i/i4sj-m8ar.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="mgtp8qbxk wm-shadow"/><path class="r4excibro wm-shadow"/><path class="qabgn-bjt"/><path class="i4sj-m8ar"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:person-cycling"} {...others} />);
}

export default Component;
