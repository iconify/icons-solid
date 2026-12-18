import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/ms_hsub0u.css';
import '../../css/u/u0weaub-t.css';
import '../../css/h/hi3p4-b9u.css';
import '../../css/z/zc1sx5bla.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ms_hsub0u"/><path class="u0weaub-t"/><path class="hi3p4-b9u"/><path class="zc1sx5bla"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:share-01-duo-stroke"} {...others} />);
}

export default Component;
