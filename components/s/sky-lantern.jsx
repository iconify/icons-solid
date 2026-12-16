import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ee7bhnw5e.css';
import '../../css/k/kz4osnb_c.css';
import '../../css/e/ekj9rkbpt.css';
import '../../css/n/nneq3up5b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ee7bhnw5e wm-k"/><path class="kz4osnb_c wm-k"/><path class="ekj9rkbpt wm-k"/><path class="nneq3up5b wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:sky-lantern"} {...others} />);
}

export default Component;
