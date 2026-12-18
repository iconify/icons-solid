import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zdgykhb4w.css';
import '../../css/h/h7mapg9re.css';
import '../../css/e/e13wanbuk.css';
import '../../css/o/oyit2d7un.css';
import '../../css/j/jilu18pfv.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="zdgykhb4w"/><path class="h7mapg9re"/><path class="e13wanbuk"/><path class="oyit2d7un"/><path class="jilu18pfv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:syringe-injection-duo-stroke"} {...others} />);
}

export default Component;
