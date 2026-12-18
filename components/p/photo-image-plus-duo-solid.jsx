import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xqsl5rbyk.css';
import '../../css/u/u0p4dnjby.css';
import '../../css/x/x9v2hswdj.css';
import '../../css/x/xsvlo5liw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xqsl5rbyk"/><path class="u0p4dnjby"/><path class="x9v2hswdj"/><path class="xsvlo5liw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:photo-image-plus-duo-solid"} {...others} />);
}

export default Component;
