import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wa892_b1k.css';
import '../../css/i/iset-57ru.css';
import '../../css/s/s1kg-bt0k.css';
import '../../css/a/aal3krata.css';
import '../../css/v/vvx5zcbvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wa892_b1k wm-shadow"/><path class="iset-57ru wm-shadow"/><path class="s1kg-bt0k"/><path class="aal3krata"/><path class="vvx5zcbvx wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:droplet-off"} {...others} />);
}

export default Component;
