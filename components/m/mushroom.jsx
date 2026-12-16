import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/ib3a7zmsd.css';
import '../../css/t/ta22rcj5f.css';
import '../../css/i/iqle4-bvd.css';
import '../../css/h/h5wznj1xo.css';
import '../../css/h/hacvtbbqw.css';
import '../../css/a/arz200b5k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="ib3a7zmsd wm-shadow"/><path class="ta22rcj5f wm-shadow"/><path class="iqle4-bvd"/><path class="h5wznj1xo"/><path class="hacvtbbqw"/><path class="arz200b5k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:mushroom"} {...others} />);
}

export default Component;
