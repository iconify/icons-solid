import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m6v238bsl.css';
import '../../css/p/pdl47bc4f.css';
import '../../css/b/be0w_g53a.css';
import '../../css/m/m3jlvdbwj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m6v238bsl"/><path class="pdl47bc4f"/><path class="be0w_g53a"/><path class="m3jlvdbwj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:share-01-duo-solid"} {...others} />);
}

export default Component;
